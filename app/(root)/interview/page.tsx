// import Agent from "@/app/components/Agent";
// import { getCurrentUser } from "@/lib/actions/auth.action";

// const Page = async () => {
//   const user = await getCurrentUser();

//   return (
//     <>
//       <h3>Interview generation</h3>

//       <Agent
//         userName={user?.name!}
//         userId={user?.id}
//         profileImage={user?.profileURL}
//         type="generate"
//       />
//     </>
//   );
// };

// export default Page;



import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async () => {
  const user = await getCurrentUser();
  
  if (!user) {
    return <div>Loading...</div>;
  }
  
  return (
    <>
      <h3>Interview generation</h3>
      <Agent
        userName={user.name}
        userId={user.id}
        // profileImage={user.profileURL ?? undefined} // ✅ Safe approach
        type="generate"
      />
    </>
  );
};

export default Page;