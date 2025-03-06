interface BarProps {
  value: number;
}

export const Bar = ({ value }: BarProps) => {
  return (
    <div className="h-3.5 bg-gray-100 w-full rounded-xl overflow-hidden">
      <div
        className="h-full bg-green-600 rounded-xl"
        style={{
          width: `${value}%`,
        }}
      />
    </div>
  );
};
