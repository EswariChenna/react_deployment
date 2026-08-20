import { name } from "../App";
export function func() {
  return 1 + 4;
}

export const Messagescomponent = () => {
  return (
    <div>
      <p>Messages</p>
      <h4>My name is : {name}</h4>
    </div>
  );
};
