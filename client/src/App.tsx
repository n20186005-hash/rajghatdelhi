import {Route,Switch} from "wouter";
import Home from "./pages/Home";
import Policy from "./pages/Policy";
import NotFound from "./pages/NotFound";
export default function App(){return <Switch><Route path="/"><Home initialLang="hi"/></Route><Route path={/^\/en\/?$/}><Home initialLang="en"/></Route><Route path={/^\/privacy\/?$/}><Policy type="privacy"/></Route><Route path={/^\/terms\/?$/}><Policy type="terms"/></Route><Route path={/^\/cookies\/?$/}><Policy type="cookies"/></Route><Route component={NotFound}/></Switch>}
