
"use client";

import { useEffect, useRef, useState } from "react";
import { logout } from "@/app/logout/actions";
import ConfirmDialog from "@/components/ConfirmDialog";
import LoadingSpinner from "@/components/LoadingSpinner";
import {
  Save,
  Send,
  EyeOff,
  UserRound,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Settings,
} from "lucide-react";

type HeaderProps = {
  isPublished: boolean;
  isPublishing: boolean;
  isSaving: boolean;
  hasUnsavedChanges: boolean;
  saveError: string;
  publishError: string;
  onSave: () => void;
  onPublishToggle: () => void;
};

const Header = ({
  isPublished,
  isPublishing,
  isSaving,
  hasUnsavedChanges,
  saveError,
  publishError,
  onSave,
  onPublishToggle,
}: HeaderProps) => {
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  const isBusy = isSaving || isPublishing;

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      const clickedDesktopMenu =
        menuRef.current?.contains(target);

      const clickedMobileDrawer =
        mobileDrawerRef.current?.contains(target);

      if (!clickedDesktopMenu && !clickedMobileDrawer) {
        setIsAccountMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsAccountMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!isAccountMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isAccountMenuOpen]);

  const toggleAccountMenu = () => {
    setIsAccountMenuOpen((prev) => !prev);
  };

  const closeAccountMenu = () => {
    setIsAccountMenuOpen(false);
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      await logout();
    } catch (error) {
      console.error("Unable to sign out:", error);
      setIsLoggingOut(false);
    }
  };

  const openLogoutDialog = () => {
    closeAccountMenu();
    setIsLogoutDialogOpen(true);
  };

  const closeLogoutDialog = () => {
    if (isLoggingOut) return;
    setIsLogoutDialogOpen(false);
  };

  const handleAccountSettings = () => {
    closeAccountMenu();
    window.location.href = "/account";
  };

  const accountMenuContent = (
    <>
      <div className="flex items-center gap-3 px-3 py-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted-background">
          <UserRound size={18} className="text-muted" />
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">
            Your account
          </p>
          <p className="text-xs text-muted">
            Manage your account
          </p>
        </div>
      </div>

      <div className="my-2 h-px bg-border" />

      <button
        type="button"
        role="menuitem"
        onClick={handleAccountSettings}
        className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-foreground transition hover:bg-muted-background"
      >
        <Settings size={18} />
        Account settings
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={openLogoutDialog}
        className="flex min-h-12 w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-danger transition hover:bg-danger-bg"
      >
        <LogOut size={18} strokeWidth={1.8} />
        Sign out
      </button>
    </>
  );

  return (
    <>
      <header className="sticky top-0 z-[100] shrink-0 border-b border-border bg-card/95 backdrop-blur-xl">
        <div className="mx-auto flex min-h-14 w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:min-h-16 sm:gap-3 sm:px-6 lg:px-10">
          <span className="shrink-0 text-lg font-bold tracking-tight text-foreground sm:text-xl">
            LinkSpace
          </span>

          <div className="flex items-center gap-1.5 sm:gap-3">
            <div className="hidden items-center gap-2 text-sm text-muted lg:flex">
              <span
                className={`h-2 w-2 rounded-full ${
                  hasUnsavedChanges ? "bg-warning" : "bg-success"
                }`}
              />

              <span>
                {hasUnsavedChanges
                  ? "Unsaved changes"
                  : "All changes saved"}
              </span>

              <span className="mx-1">·</span>

              <span>{isPublished ? "Published" : "Draft"}</span>
            </div>

            <span
              className={`h-2 w-2 rounded-full sm:mr-1 lg:hidden ${
                hasUnsavedChanges ? "bg-warning" : "bg-success"
              }`}
              title={
                hasUnsavedChanges
                  ? "Unsaved changes"
                  : "All changes saved"
              }
              aria-label={
                hasUnsavedChanges
                  ? "Unsaved changes"
                  : "All changes saved"
              }
            />

            {/* Save button */}
            <button
              type="button"
              onClick={onSave}
              disabled={isBusy || !hasUnsavedChanges}
              aria-label={isSaving ? "Saving changes" : "Save changes"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground transition hover:bg-muted-background disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
            >
              {isSaving ? (
                <LoadingSpinner size="md" />
              ) : (
                <Save size={17} strokeWidth={1.8} />
              )}

              <span className="hidden text-sm font-medium sm:inline">
                Save
              </span>
            </button>

            {/* Publish button */}
            <button
              type="button"
              onClick={onPublishToggle}
              disabled={isBusy}
              aria-label={
                isPublishing
                  ? isPublished
                    ? "Unpublishing page"
                    : "Publishing page"
                  : isPublished
                    ? "Unpublish page"
                    : "Publish page"
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:h-10 sm:w-auto sm:gap-2 sm:px-4"
            >
              {isPublishing ? (
                <LoadingSpinner size="md" />
              ) : isPublished ? (
                <EyeOff size={17} strokeWidth={1.8} />
              ) : (
                <Send size={17} strokeWidth={1.8} />
              )}

              <span className="hidden text-sm font-medium sm:inline">
                {isPublished ? "Unpublish" : "Publish"}
              </span>
            </button>

            {/* Desktop account menu */}
            <div className="relative hidden sm:block" ref={menuRef}>
              <button
                type="button"
                onClick={toggleAccountMenu}
                aria-expanded={isAccountMenuOpen}
                aria-haspopup="menu"
                aria-label="Account menu"
                className="flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-foreground transition hover:bg-muted-background"
              >
                <UserRound size={17} strokeWidth={1.8} />

                <span className="text-sm font-medium">Account</span>

                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    isAccountMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isAccountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+10px)] z-[110] w-56 overflow-hidden rounded-2xl border border-border bg-card p-2 shadow-xl"
                >
                  {accountMenuContent}
                </div>
              )}
            </div>

            {/* Mobile hamburger button */}
            <button
              type="button"
              onClick={toggleAccountMenu}
              aria-expanded={isAccountMenuOpen}
              aria-haspopup="dialog"
              aria-label={isAccountMenuOpen ? "Close menu" : "Open menu"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-card text-foreground transition hover:bg-muted-background sm:hidden"
            >
              {isAccountMenuOpen ? (
                <X size={19} strokeWidth={1.8} />
              ) : (
                <Menu size={19} strokeWidth={1.8} />
              )}
            </button>
          </div>
        </div>

        {(saveError || publishError) && (
          <div className="mx-auto w-full max-w-[1440px] space-y-1 px-3 pb-3 sm:px-6 lg:px-10">
            {saveError && (
              <p role="alert" className="text-sm text-danger">
                {saveError}
              </p>
            )}

            {publishError && (
              <p role="alert" className="text-sm text-danger">
                {publishError}
              </p>
            )}
          </div>
        )}
      </header>

      {/* Mobile drawer and backdrop */}
      <div
        className={`fixed inset-0 z-[120] transition-[visibility] duration-300 sm:hidden ${
          isAccountMenuOpen
            ? "visible"
            : "invisible delay-300"
        }`}
        aria-hidden={!isAccountMenuOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={isAccountMenuOpen ? 0 : -1}
          onClick={closeAccountMenu}
          className={`absolute inset-0 h-full w-full bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
            isAccountMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Sliding drawer */}
        <aside
          ref={mobileDrawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Account menu"
          className={`absolute right-0 top-0 flex h-dvh w-[78%] max-w-[380px] flex-col border-l border-border bg-card shadow-2xl transition-transform duration-300 ease-out ${
            isAccountMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex min-h-14 shrink-0 items-center justify-between border-b border-border px-5">
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Menu
            </span>

            <button
              type="button"
              onClick={closeAccountMenu}
              aria-label="Close menu"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted transition hover:bg-muted-background hover:text-foreground"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {accountMenuContent}
          </div>

          <div className="shrink-0 border-t border-border px-5 py-4">
            <p className="text-xs text-muted">LinkSpace</p>
          </div>
        </aside>
      </div>


      <ConfirmDialog
        isOpen={isLogoutDialogOpen}
        title="Sign out of LinkSpace?"
        description="Are you sure you want to sign out of your account? You will need to log in again to access your editor."
        confirmText="Sign out"
        cancelText="Stay logged in"
        variant="danger"
        isLoading={isLoggingOut}
        onConfirm={handleLogout}
        onCancel={closeLogoutDialog}
      />
    </>
  );
};

export default Header;
