import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";

import Home from "@/pages/Home";
import Cours from "@/pages/Cours";
import Atelier from "@/pages/Atelier";
import Inscription from "@/pages/Inscription";
import Blogue from "@/pages/Blogue";
import Article from "@/pages/Article";
import Boutique from "@/pages/Boutique";
import Panier from "@/pages/Panier";
import Product from "@/pages/Product";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/cours" component={Cours} />
      <Route path="/atelier" component={Atelier} />
      <Route path="/inscription" component={Inscription} />
      <Route path="/blogue" component={Blogue} />
      <Route path="/blogue/:slug" component={Article} />
      <Route path="/boutique" component={Boutique} />
      <Route path="/boutique/panier" component={Panier} />
      <Route path="/boutique/:id" component={Product} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CartProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </CartProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
