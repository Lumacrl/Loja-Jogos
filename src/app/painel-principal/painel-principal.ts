import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProdutoService } from '../servicos/produto.service';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.html',
  styleUrls: ['./painel-principal.css'],
  imports: [CommonModule]
})
export class PainelPrincipal implements OnInit {

  produtos: any[] = [];

  constructor(
    private produtoService: ProdutoService,
    private router: Router
  ) {}

  ngOnInit(): void {  
  this.listarProdutos();
}

listarProdutos(): void {
  this.produtoService.obterProdutos().subscribe({
    next: (dados: any[]) => {      
      this.produtos = dados;
    },
    error: (err) => {
      console.error('Erro ao buscar produtos:', err);      
    }
  });
}

  excluirProduto(id: number): void {
    if (confirm('Deseja realmente excluir este produto?')) {
      this.produtoService.deletarProduto(id).subscribe(() => {
        alert('Produto excluído com sucesso!');
        this.listarProdutos();
      });
    }
  }

  editarProduto(id: number): void {
    this.router.navigate(['/cadastro-produto', id]);
  }
}
