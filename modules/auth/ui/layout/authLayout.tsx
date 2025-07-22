interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="h-full flex items-center justify-center p-3">
      <div className="lg:h-[550px] w-full max-w-sm md:max-w-xl lg:max-w-4xl xl:max-w-4xl 2xl:max-w-6xl">
        {children}
      </div>
    </main>
  );
};
