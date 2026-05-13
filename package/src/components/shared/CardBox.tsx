import { Card } from "@/components/ui/card";
import React from "react";


interface MyAppProps {
  children: React.ReactNode;
  className?: string;
}
const CardBox: React.FC<MyAppProps> = ({ children, className }) => {
  return (
    <Card className={`card p-30 shadow-md dark:shadow-none border-none bg-white dark:bg-darkgray ${className} `}
      style={{
        borderRadius: `12px`,
      }}
    >{children}</Card>
  );

};
export default CardBox;
