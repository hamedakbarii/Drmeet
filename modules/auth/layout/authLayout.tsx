interface AuthLayoutProps {
  children: React.ReactNode;
}

export const AuthLayout = ({ children }: AuthLayoutProps) => {
  return (
    <main className="h-full flex items-center justify-center bg-gradient-to-bl from-[#3dffbf] to-sky-600">
      <div className="bg-white lg:h-[520px] w-full max-w-sm md:max-w-xl lg:max-w-4xl xl:max-w-4xl 2xl:max-w-6xl rounded-xl p-3 shadow-xl">
        {children}
      </div>
    </main>
  );
};
