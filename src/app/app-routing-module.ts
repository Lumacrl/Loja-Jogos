import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Inicio } from './inicio/inicio';
import { Login } from './login/login';
import { PainelPrincipal } from './painel-principal/painel-principal';
import { CadastroProduto } from './cadastro-produto/cadastro-produto';

const routes: Routes = [
  { path: 'inicio', component: Inicio },
  { path: 'login', component: Login },

  { path: 'painel-principal', component: PainelPrincipal },

  { path: 'cadastro-produto', component: CadastroProduto },
  { path: 'cadastro-produto/:id', component: CadastroProduto },
 
  { path: '', redirectTo: '/painel-principal', pathMatch: 'full' },
  
  { path: '**', redirectTo: '/painel-principal' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
