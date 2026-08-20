import React from "react";
import { Messagescomponent, func } from "./components/Messages";
import { Mediafiles } from "./components/Media";
import { reverse } from "./day1";

export const name = "sharath";
const App = () => {
  console.log(reverse());
  return (
    <>
      <p>App Component</p>
      <Messagescomponent />
      <Mediafiles />
    </>
  );
};
export default App;

//Named export ki alias rayochu main.jsx lo rasanu like App place lo yedina thisukovachu like mana names kuda
//yidi only default export ki matharamo support default export ikkada App kabatti main lo nenu
//comp ni add chesi call chesa work ayindi
export class Helloworld extends React.Component {
  render() {
    return (
      <div>
        <h2>Hello world</h2>
        {func()}
      </div>
    );
  }
}
