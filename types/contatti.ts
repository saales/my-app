import type { Dispatch, SetStateAction } from "react";

export interface ContattiProps {
  name: string;
  email: string;
  message: string;
  internalState: number;
  setState: Dispatch<SetStateAction<number>>;
}