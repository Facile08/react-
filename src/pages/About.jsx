import React from "react";
import { Button } from "../components/Button/Button";

export const About = () => {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">О нас</h1>
      
      <Button
        color="secondary"
        size="middle"
        title="Связаться с нами"
        onClick={() => console.log('Открыть форму связи')}
      >
        <span>https://t.me/Terrawolfs/a</span>
      </Button>
    </div>
  );
};