import { Button } from "./ui/button";

export function McqButton() {
  return (
    <Button variant="outline" className="flex">
      <span className="flex-none">A</span>
      <span className="flex-2">Option</span>
    </Button>
  );
}
