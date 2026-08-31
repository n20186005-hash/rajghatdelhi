// Design: 德里晨光 / Indian Modernism editorial field guide. Policy pages keep the same paper-and-ochre archive language.
import { Route, Switch } from "wouter";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Policy from "./pages/Policy";

function App() {
  return <Switch><Route path="/" component={Home} /><Route path="/404" component={NotFound} /><Route path="/privacy"><Policy type="privacy" /></Route><Route path="/terms"><Policy type="terms" /></Route><Route path="/cookies"><Policy type="cookies" /></Route><Route component={NotFound} /></Switch>;
}
export default App;
