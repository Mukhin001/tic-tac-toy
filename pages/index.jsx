import { Header } from "../components/header";
import { Game } from "../components/game-new";
import { UiTextField } from "../components/uikit/ui-text-field";

const HomePage = () => {
  return (
    <HomePageLayot header={<Header></Header>}>
      <UiTextField
        label="Label"
        placeholder="Placeholder"
        required
        helperText="Helper text!"
        errorText="Error text"
      />
      <Game></Game>
    </HomePageLayot>
  );
};

export default HomePage;

const HomePageLayot = ({ header, children }) => {
  return (
    <div className="bg-slate-400 min-h-screen">
      {header}
      <main className="pt-6 mx-auto w-max">{children}</main>
    </div>
  );
};
