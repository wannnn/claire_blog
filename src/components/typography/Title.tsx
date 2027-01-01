import type { ReactNode } from "react";

const Title = ({ title }: { title: ReactNode }) => {
  return <h1 className="text-2xl font-medium mb-2 text-gray-900">{title}</h1>;
};

export default Title;
