"use client"
import { Button } from "@repo/ui/button";
import { TextInput } from "@repo/ui/TextInput";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Page(){
  const [inputVal, setInputVal] = useState("");
  const router = useRouter();
  return (
    <div>
      <TextInput onchange={(e) => setInputVal(e.target.value)}  placeholder="Enter Room Id"/>
      <Button onclick={() => router.push('/chat/123')}> Join Room </Button>
    </div>
  )

}
