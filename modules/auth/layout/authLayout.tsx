interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="h-full flex items-center justify-center bg-gradient-to-bl from-[#3dffbf] to-sky-600">
      {children}
    </main>
  );
};
