"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AuthModalsProps {
  isLoginModalOpen: boolean;
  isRegisterModalOpen: boolean;
  onLoginModalChange: (open: boolean) => void;
  onRegisterModalChange: (open: boolean) => void;
  onGoogleLogin: () => void;
  onGoogleRegister: () => void;
}

/**
 * Google OAuth Icon SVG Component
 * Reusable SVG icon for Google authentication buttons
 */
const GoogleIcon = () => (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

/**
 * Google Auth Button Component
 * Reusable button for Google OAuth authentication
 */
const GoogleAuthButton = ({
  onClick,
  label,
}: {
  onClick: () => void;
  label: string;
}) => (
  <Button
    onClick={onClick}
    className="mx-auto flex w-full max-w-xs items-center justify-center gap-2 rounded-lg border-2 border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-gray-800 shadow-md transition-all duration-300 hover:border-gray-300 hover:bg-gray-50 hover:shadow-lg focus:ring-2 focus:ring-blue-100 focus:outline-none sm:max-w-sm sm:gap-3 sm:px-6 sm:py-5 sm:text-base"
  >
    <GoogleIcon />
    <span>{label}</span>
  </Button>
);

/**
 * Terms and Privacy Policy Footer Component
 * Reusable footer for auth modals
 */
const AuthModalFooter = () => (
  <p className="px-4 text-center text-xs leading-relaxed text-gray-500">
    By continuing, you agree to our{" "}
    <span className="cursor-pointer text-blue-600 hover:text-blue-700">
      Terms of Service
    </span>{" "}
    and{" "}
    <span className="cursor-pointer text-blue-600 hover:text-blue-700">
      Privacy Policy
    </span>
  </p>
);

/**
 * AuthModals Component
 * Reusable component for Login and Register authentication modals
 */
export default function AuthModals({
  isLoginModalOpen,
  isRegisterModalOpen,
  onLoginModalChange,
  onRegisterModalChange,
  onGoogleLogin,
  onGoogleRegister,
}: AuthModalsProps) {
  return (
    <>
      {/* Login Modal */}
      <Dialog open={isLoginModalOpen} onOpenChange={onLoginModalChange}>
        <DialogContent className="mx-auto w-[90%] max-w-sm sm:max-w-md">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-center text-xl font-bold text-gray-900 sm:text-2xl">
              Welcome Back
            </DialogTitle>
            <p className="text-center text-sm text-gray-600">
              Sign in to access your account
            </p>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <GoogleAuthButton
              onClick={onGoogleLogin}
              label="Continue with Google"
            />
            <AuthModalFooter />
          </div>
        </DialogContent>
      </Dialog>

      {/* Register Modal */}
      <Dialog open={isRegisterModalOpen} onOpenChange={onRegisterModalChange}>
        <DialogContent className="mx-auto w-[90%] max-w-sm sm:max-w-md">
          <DialogHeader className="space-y-3">
            <DialogTitle className="text-center text-xl font-bold text-gray-900 sm:text-2xl">
              Create Account
            </DialogTitle>
            <p className="text-center text-sm text-gray-600">
              Sign up to get started with your account
            </p>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <GoogleAuthButton
              onClick={onGoogleRegister}
              label="Continue with Google"
            />
            <AuthModalFooter />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
