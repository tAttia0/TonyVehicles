import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonIcon } from '@ionic/angular/standalone';
import { FacebookAuthProvider, GoogleAuthProvider, TwitterAuthProvider } from 'firebase/auth';
import { ToastrService } from 'ngx-toastr';
import { C_APPLE, C_FACEBOOK, C_GOOGLE, C_HOME, C_SIGN_IN, C_SIGN_UP, C_TWITTER } from 'src/app/shared/app-constats/app-constats';
import { homeRouteName } from 'src/app/shared/app-constats/app-router-name';
import { SVG_APPLE, SVG_FACEBOOK, SVG_GOOGLE, SVG_HOME, SVG_TWITTER } from 'src/app/shared/app-constats/app-svg';
import { LoginStateService } from 'src/app/shared/services/login-state.service';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonIcon,
    ToolbarComponent
  ]
})
export class LoginPage implements OnInit {

  SignIn = C_SIGN_IN + " / " + C_SIGN_UP
  Google = C_GOOGLE
  Facebook = C_FACEBOOK
  Twitter = C_TWITTER
  Apple = C_APPLE
  Home = C_HOME

  SvgGoogle = SVG_GOOGLE
  SvgFacebook = SVG_FACEBOOK
  SvgTwitter = SVG_TWITTER
  SvgApple = SVG_APPLE
  SvgHome = SVG_HOME

  constructor(private router: Router, private alertService: ToastrService, private loginStateService: LoginStateService) { }

  async ngOnInit() { }

  async loginWithGoogle(): Promise<void> {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({
      prompt: 'select_account',
    });
    await this.loginStateService.loginWithProvider(provider);

  }

  async loginWithFacebook() {
    const provider = new FacebookAuthProvider();
    provider.setCustomParameters({
      display: 'popup',
    });
    await this.loginStateService.loginWithProvider(provider);
  }

  async loginWithTwitter() {
    const provider = new TwitterAuthProvider();
    await this.loginStateService.loginWithProvider(provider);
  }

  async loginWithApple() {
    // Apple authentication requires a separate setup
    // You can use the 'firebase/auth' package to handle Apple authentication
    // For more information, see the Firebase documentation
  }

  goHomeClick() {
    this.router.navigate([homeRouteName])
  }
}
