import { invalid } from '@angular/compiler/src/render3/view/util';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from 'src/app/model/User';
import { AuthService } from 'src/app/service/auth.service';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-user-edit',
  templateUrl: './user-edit.component.html',
  styleUrls: ['./user-edit.component.css']
})
export class UserEditComponent implements OnInit {

  user: User = new User()
  idUser: number
  confirmarSenha: string
  tipoUsuario: string
  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    window.scroll(0,0)
    if(environment.Token==''){
      this.router.navigate(['/entrar'])
    }
    this.idUser = this.route.snapshot.params['id']
    this.findByIdUser(this.idUser)
  }
  confirmSenha(event: any){
    this.confirmSenha = event.target.value
  }
  tipoUser(event:any){
    this.tipoUsuario = event.target.value
  }
  findByIdUser(id: number){
    this.authService.getByIdUser(id).subscribe((resp: User)=>{
      this.user = resp
    })
  }
  atualizar(){
    this.user.tipo = this.tipoUsuario
    if(this.user.tipo!=this.confirmarSenha){
      alert('As senhas são incompatíveis')
    }
    else{
      this.authService.cadastrar(this.user).subscribe((resp: User)=>{
        this.user=resp
        this.router.navigate(['/inicio'])
        alert('Usuário atualizado com sucesso,refaça o login')
        environment.Token=''
        environment.nome=''
        environment.foto=''
        environment.id=0
      })
    }
  }

}
