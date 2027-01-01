import type { ReactNode } from "react";

const Date = ({ date }: { date: ReactNode }) => {
  return <h2 className="text-base font-medium text-gray-700 mb-6">{date}</h2>;
};

export default Date;
