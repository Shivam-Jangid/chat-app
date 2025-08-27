import { ChangeEvent } from "react";


interface TextInputProps {
    placeholder:string;
    onchange?:(e:ChangeEvent<HTMLInputElement>) => void;    
}

export function TextInput({placeholder, onchange}:TextInputProps) {

  return (
      <input onChange={onchange} type="text" placeholder={placeholder} />
  )
}
