import { Route, Switch } from "wouter";
import Home from "./pages/Home";
import Policy from "./pages/Policy";
import NotFound from "./pages/NotFound";
import Nearby, { attractions } from "./pages/Nearby";

export default function App() {
  return <Switch>
    <Route path="/delhi-route-map/"><Nearby lang="hi" routeMap /></Route>
    <Route path="/en/delhi-route-map/"><Nearby lang="en" routeMap /></Route>
    <Route path="/"><Home initialLang="hi" /></Route>
    <Route path={/^\/en\/?$/}><Home initialLang="en" /></Route>
    <Route path={/^\/(en\/)?nearby(?:\/([^/]+))?\/?$/}>
      {(params) => {
        const slug = params[1];
        if (slug && !attractions.some((place) => place.slug === slug)) return <NotFound />;
        return <Nearby lang={params[0] ? "en" : "hi"} slug={slug} />;
      }}
    </Route>
    <Route path={/^\/privacy\/?$/}><Policy type="privacy" /></Route>
    <Route path={/^\/terms\/?$/}><Policy type="terms" /></Route>
    <Route path={/^\/cookies\/?$/}><Policy type="cookies" /></Route>
    <Route component={NotFound} />
  </Switch>;
}
