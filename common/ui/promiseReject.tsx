interface PromiseRejectProps {
  rejectedPromise: PromiseRejectedResult;
}

export const PromiseReject = ({ rejectedPromise }: PromiseRejectProps) => {
  return (
    <div className="w-full h-full">
      <p className="text-rose-500">مشکلی پیش آمده بعداً تلاش کنید</p>
      <p className="text-gray-500">{`( ارور: ${rejectedPromise.reason} به واحد پشتیبانی اطلاع دهید)`}</p>
    </div>
  );
};
