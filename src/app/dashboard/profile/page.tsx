
"use client";

import { useEffect, useRef, useState } from "react";
import ProfileHeader from "@/components/dashboard/profile/profileHeader";
import ProfileForm, {
  ProfileFormData,
} from "@/components/dashboard/profile/profileForm";
import SocialLinksForm, {
  SocialLinksData,
} from "@/components/dashboard/profile/socialLinksForm";
import ProfilePreview from "@/components/dashboard/profile/profilePreview";

const emptyProfile: ProfileFormData = {
  fullName: "",
  username: "",
  contactEmail: "",
  headline: "",
  bio: "",
  location: "",
  template: "DEVELOPER",
};

const emptySocialLinks: SocialLinksData = {
  githubUrl: "",
  linkedinUrl: "",
  websiteUrl: "",
};

export default function ProfilePage() {
  const [profile, setProfile] = useState<ProfileFormData | null>(null);
  const [socialLinks, setSocialLinks] = useState<SocialLinksData | null>(null);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  const [socialMessage, setSocialMessage] = useState("");
  const [socialError, setSocialError] = useState("");

  const profileFormRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchProfile() {
      try {
        const response = await fetch("/api/profile");
        const result = await response.json();

        if (cancelled) return;

        if (response.status === 404) {
          setProfile(null);
          setSocialLinks(null);
          return;
        }

        if (!response.ok) {
          throw new Error(result.error || "Failed to load profile.");
        }

        const savedProfile = result.profile;

        setProfile({
          fullName: savedProfile.fullName ?? "",
          username: savedProfile.username ?? "",
          contactEmail: savedProfile.contactEmail ?? "",
          headline: savedProfile.headline ?? "",
          bio: savedProfile.bio ?? "",
          location: savedProfile.location ?? "",
          template: savedProfile.template ?? "DEVELOPER",
        });

        setSocialLinks({
          githubUrl: savedProfile.githubUrl ?? "",
          linkedinUrl: savedProfile.linkedinUrl ?? "",
          websiteUrl: savedProfile.websiteUrl ?? "",
        });

        setAvatarUrl(savedProfile.avatarUrl ?? null);
      } catch (error) {
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Something went wrong while loading your profile."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleProfileSubmit(data: ProfileFormData) {
    setProfileMessage("");
    setProfileError("");

    try {
      const isCreating = !profile;

      const response = await fetch("/api/profile", {
        method: isCreating ? "POST" : "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to save profile.");
      }

      const savedProfile = result.profile;

      setProfile({
        fullName: savedProfile.fullName ?? "",
        username: savedProfile.username ?? "",
        contactEmail: savedProfile.contactEmail ?? "",
        headline: savedProfile.headline ?? "",
        bio: savedProfile.bio ?? "",
        location: savedProfile.location ?? "",
        template: savedProfile.template ?? "DEVELOPER",
      });

      setSocialLinks({
        githubUrl: savedProfile.githubUrl ?? "",
        linkedinUrl: savedProfile.linkedinUrl ?? "",
        websiteUrl: savedProfile.websiteUrl ?? "",
      });

      setAvatarUrl(savedProfile.avatarUrl ?? null);

      setProfileMessage(
        isCreating
          ? "Profile created successfully."
          : "Profile updated successfully."
      );
    } catch (error) {
      setProfileError(
        error instanceof Error
          ? error.message
          : "Failed to save profile."
      );
    }
  }

  function handleAvatarUpload(url: string) {
    setAvatarUrl(url);
  }

  async function handleSocialLinksSubmit(data: SocialLinksData) {
    setSocialMessage("");
    setSocialError("");

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to update social links.");
      }

      const savedProfile = result.profile;

      setSocialLinks({
        githubUrl: savedProfile.githubUrl ?? "",
        linkedinUrl: savedProfile.linkedinUrl ?? "",
        websiteUrl: savedProfile.websiteUrl ?? "",
      });

      setSocialMessage("Social links updated successfully.");
    } catch (error) {
      setSocialError(
        error instanceof Error
          ? error.message
          : "Failed to update social links."
      );
    }
  }

  function handleEditProfile() {
    profileFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  }

  if (loading) {
    return (
      <div className="py-10 text-center">
        Loading your profile...
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="py-10 text-center text-red-500">
        {loadError}
      </div>
    );
  }

  // First-time profile creation.
  if (!profile || !socialLinks) {
    return (
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Create your profile</h1>
          <p className="mt-2 text-muted-foreground">
            Set up your personal profile and create your public portfolio.
            You can add projects, skills, and other details later.
          </p>
        </div>

        <ProfileForm
          key="create-profile"
          initialData={emptyProfile}
          onSubmit={handleProfileSubmit}
          submitLabel="Create profile"
        />

        {profileMessage && (
          <p className="text-sm text-green-600">
            {profileMessage}
          </p>
        )}

        {profileError && (
          <p className="text-sm text-red-500">
            {profileError}
          </p>
        )}
      </div>
    );
  }

  // Existing profile management.
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">
          Manage your personal information and public profile.
        </p>
      </div>

      <ProfileHeader
        fullName={profile.fullName}
        headline={profile.headline}
        username={profile.username}
        avatarUrl={avatarUrl}
        onEdit={handleEditProfile}
        onAvatarUpload={handleAvatarUpload}
      />

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <div ref={profileFormRef}>
            <ProfileForm
              key="edit-profile"
              initialData={profile}
              onSubmit={handleProfileSubmit}
              submitLabel="Save changes"
            />

            {profileMessage && (
              <p className="mt-3 text-sm text-green-600">
                {profileMessage}
              </p>
            )}

            {profileError && (
              <p className="mt-3 text-sm text-red-500">
                {profileError}
              </p>
            )}
          </div>

          <div>
            <SocialLinksForm
              initialData={socialLinks}
              onSubmit={handleSocialLinksSubmit}
            />

            {socialMessage && (
              <p className="mt-3 text-sm text-green-600">
                {socialMessage}
              </p>
            )}

            {socialError && (
              <p className="mt-3 text-sm text-red-500">
                {socialError}
              </p>
            )}
          </div>
        </div>

        <div className="xl:sticky xl:top-28 xl:self-start">
          <ProfilePreview
            {...profile}
            {...socialLinks}
            avatarUrl={avatarUrl}
          />
        </div>
      </div>
    </div>
  );
}
