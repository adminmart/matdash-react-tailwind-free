import { Card } from "@/components/ui/card";
import React from "react";


interface MyAppProps {
  children: React.ReactNode;
  className?: string;
}
const OutlineCard: React.FC<MyAppProps> = ({ children, className }) => {


  return (
    <Card className={`card ${className} border border-ld bg-white dark:bg-darkgray shadow-none p-30`} style={{ borderRadius: '12px' }}>{children}</Card>
  );

};

export default OutlineCard;
