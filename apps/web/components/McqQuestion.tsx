import { McqButton } from "./McqButton";
import { Card, CardContent } from "./ui/card";

export function McqQuestion() {
  return (
    <Card className="w-fit flex justify-center h-full items-center.">
      <CardContent className="flex">
        <div className="flex flex-col gap-4">
          <h3>
            Which of the following is a popular programming language for
            developing multimedia webpages
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <McqButton>option</McqButton>
            <McqButton>option</McqButton> <McqButton>option</McqButton>
            <McqButton>option</McqButton>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
