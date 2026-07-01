import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CartProvider } from "@/contexts/CartContext";
import { AdminAuthProvider } from "@/contexts/AdminAuthContext";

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

import { AdminLayout } from "@/components/admin/AdminLayout";
import Login from "@/pages/admin/Login";
import Dashboard from "@/pages/admin/Dashboard";
import AdminCours from "@/pages/admin/Cours";
import AdminInscriptions from "@/pages/admin/Inscriptions";
import AdminBoutique from "@/pages/admin/BoutiqueAdmin";
import AdminCommandes from "@/pages/admin/Commandes";
import AdminMessages from "@/pages/admin/Messages";
import AdminBlogue from "@/pages/admin/BlogueAdmin";
import AdminParametres from "@/pages/admin/Parametres";

const queryClient = new QueryClient();

function AdminSection() {
  return (
    <AdminAuthProvider>
      <Switch>
        <Route path="/admin/login" component={Login} />
        <Route path="/admin/cours">
          {() => <AdminLayout><AdminCours /></AdminLayout>}
        </Route>
        <Route path="/admin/inscriptions">
          {() => <AdminLayout><AdminInscriptions /></AdminLayout>}
        </Route>
        <Route path="/admin/boutique">
          {() => <AdminLayout><AdminBoutique /></AdminLayout>}
        </Route>
        <Route path="/admin/commandes">
          {() => <AdminLayout><AdminCommandes /></AdminLayout>}
        </Route>
        <Route path="/admin/messages">
          {() => <AdminLayout><AdminMessages /></AdminLayout>}
        </Route>
        <Route path="/admin/blogue">
          {() => <AdminLayout><AdminBlogue /></AdminLayout>}
        </Route>
        <Route path="/admin/parametres">
          {() => <AdminLayout><AdminParametres /></AdminLayout>}
        </Route>
        <Route path="/admin">
          {() => <AdminLayout><Dashboard /></AdminLayout>}
        </Route>
      </Switch>
    </AdminAuthProvider>
  );
}

function Router() {
  return (
    <Switch>
      {/* Public pages */}
      <Route path="/" component={Home} />
      <Route path="/cours" component={Cours} />
      <Route path="/atelier" component={Atelier} />
      <Route path="/inscription" component={Inscription} />
      <Route path="/blogue" component={Blogue} />
      <Route path="/blogue/:slug" component={Article} />
      <Route path="/boutique/panier" component={Panier} />
      <Route path="/boutique/:id" component={Product} />
      <Route path="/boutique" component={Boutique} />
      <Route path="/contact" component={Contact} />

      {/* All /admin/* routes handled by AdminSection */}
      <Route path="/admin/:rest*">
        {() => <AdminSection />}
      </Route>
      <Route path="/admin">
        {() => <AdminSection />}
      </Route>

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
