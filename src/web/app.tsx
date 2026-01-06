import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Forum from "./pages/forum";
import PostPage from "./pages/post";
import { Provider } from "./components/provider";

function App() {
	return (
		<Provider>
			<Switch>
				<Route path="/" component={Index} />
				<Route path="/forum" component={Forum} />
				<Route path="/forum/post/:id" component={PostPage} />
			</Switch>
		</Provider>
	);
}

export default App;
