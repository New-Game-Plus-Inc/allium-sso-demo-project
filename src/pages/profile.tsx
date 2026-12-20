import { AvatarCard } from "@/components/profile/avatar-card";
import { ProfileForm } from "@/components/profile/profile-form";
import { useAuth } from "@/context/auth/use-auth";

const ProfilePage = () => {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl tracking-[-0.25px]">Profile</h1>
        <p className="text-sm text-muted-foreground">Manage your photo and personal details.</p>
      </div>
      <div className="grid items-start gap-6 lg:grid-cols-[18rem_1fr] xl:grid-cols-[20rem_1fr] xl:gap-8">
        <AvatarCard />
        <ProfileForm key={`${user.firstName}|${user.lastName}|${user.displayName}`} user={user} />
      </div>
    </div>
  );
};

export default ProfilePage;
