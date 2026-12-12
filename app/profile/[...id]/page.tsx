"use client";

import Loading from "@/components/Loading";
import Posts from "@/components/Profile";
import UserDNE from "@/components/UserDNE";
import { getPromptByCreatorId, getUserById } from "@/utils/actions";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState, use } from "react";

const UserPage = (props: { params: Promise<{ id: string[] }> }) => {
  const params = use(props.params);
  const profileId = Array.isArray(params.id) ? params.id[0] : params.id;
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [firstName, setFirstName] = useState<string>("");
  const [noUser, setNoUser] = useState<boolean>(false);
  const router = useRouter();
  const { data: session, status } = useSession();
  useEffect(() => {
    if (status === "authenticated" && session?.user.id === profileId) {
      router.push("/profile");
      return;
    }

    const fetchPosts = async () => {
      try {
        const response = await getPromptByCreatorId(profileId);
        const responsePosts = JSON.parse(response);
        if (responsePosts.length) {
          setFirstName(responsePosts[0].creator.fName);
          setPosts(responsePosts);
        } else {
          const user = await getUserById(profileId);
          const parsedUser = JSON.parse(user);
          if (!parsedUser?.fName) {
            setNoUser(true);
          } else {
            setFirstName(parsedUser.fName);
          }
        }
      } catch (err) {
        setNoUser(true);
      } finally {
        setIsLoading(false);
      }
    };

    if (profileId) {
      fetchPosts();
    }
  }, [status, profileId, session?.user.id, router]);

  return noUser ? (
    <UserDNE />
  ) : status === "loading" || isLoading ? (
    <Loading />
  ) : (
    <Posts
      name={`${firstName}'s`}
      desc={
        posts?.length
          ? `Here are ${firstName}'s Prompts.`
          : `Looks like ${firstName} hasn't posted any prompts.`
      }
      data={posts}
      handleDelete={null}
      handleEdit={null}
    />
  );
};

export default UserPage;
