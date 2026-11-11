
import type { AppearanceData, LinkData, ProfileData } from "./types";

type ProfilePreviewProps = {
  profileData: ProfileData;
  links: LinkData[];
  appearance: AppearanceData;
  showEmptyState?: boolean;
};

const GRADIENT_DIRECTIONS: Record<
  AppearanceData["gradientDirection"],
  string
> = {
  diagonal: "135deg",
  horizontal: "90deg",
  vertical: "180deg",
};

const ProfilePreview = ({
  profileData,
  links,
  appearance,
  showEmptyState = true,
}: ProfilePreviewProps) => {
  const backgroundImage =
    appearance.backgroundGradient === "none"
      ? undefined
      : `linear-gradient(
          ${GRADIENT_DIRECTIONS[appearance.gradientDirection]},
          ${appearance.gradientColor1},
          ${appearance.gradientColor2}
        )`;

  const displayName =
    profileData.displayName || profileData.username || "Your Name";

  return (
    <div
      className="flex h-full min-h-0 flex-col items-center overflow-y-auto overscroll-contain px-5 pb-5 pt-6 sm:px-6 sm:pt-8 lg:pt-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      style={{
        backgroundColor: appearance.backgroundColor,
        backgroundImage,
        color: appearance.textColor,
      }}
    >
      {profileData.avatarUrl ? (
        <img
          src={profileData.avatarUrl}
          alt={`${displayName}'s profile`}
          loading="lazy"
          decoding="async"
          className="mb-3 h-16 w-16 shrink-0 rounded-full object-cover sm:mb-4 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
        />
      ) : (
        <div
          aria-hidden="true"
          className="mb-3 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-black/10 text-xl font-semibold sm:mb-4 sm:h-20 sm:w-20 sm:text-2xl lg:h-24 lg:w-24 lg:text-3xl"
        >
          {displayName.charAt(0).toUpperCase()}
        </div>
      )}

      <h1 className="max-w-full text-center text-lg font-semibold break-words sm:text-xl lg:text-2xl">
        {displayName}
      </h1>

      {profileData.bio && (
        <p className="mt-2 max-w-xs text-center text-sm break-words opacity-80 sm:text-base">
          {profileData.bio}
        </p>
      )}

      <div className="mt-5 flex w-full max-w-sm flex-col gap-3 sm:mt-6 lg:mt-8">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 w-full items-center justify-center rounded-xl px-4 py-3 text-center text-sm font-medium break-words transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current sm:text-base"
            style={{
              backgroundColor: appearance.buttonColor,
              color: appearance.buttonTextColor,
            }}
          >
            {link.title || "Untitled link"}
          </a>
        ))}

        {showEmptyState && links.length === 0 && (
          <p className="py-6 text-center text-sm opacity-50">
            Your links will appear here
          </p>
        )}
      </div>

      <div className="mt-auto pt-8 text-xs font-semibold tracking-widest opacity-40 sm:pt-10">
        LINKSPACE
      </div>
    </div>
  );
};

export default ProfilePreview;
