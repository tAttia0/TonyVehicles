import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { FormsModule } from '@angular/forms';
import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonContent, IonHeader, IonIcon } from '@ionic/angular/standalone';
import { FacebookAuthProvider, GoogleAuthProvider, TwitterAuthProvider } from 'firebase/auth';
import { C_APPLE, C_FACEBOOK, C_GOOGLE, C_SIGN_IN, C_SIGN_UP, C_TWITTER } from 'src/app/shared/app-constats/app-constats';
import { ToolbarComponent } from "../../components/toolbar/toolbar.component";
import { SVG_APPLE, SVG_FACEBOOK, SVG_GOOGLE, SVG_HOME, SVG_TWITTER } from 'src/app/shared/app-constats/app-svg';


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

  SvgGoogle = SVG_GOOGLE
  SvgFacebook = SVG_FACEBOOK
  SvgTwitter = SVG_TWITTER
  SvgApple = SVG_APPLE
  SvgHome = SVG_HOME

  constructor(private afAuth: AngularFireAuth) { }

  async ngOnInit() { }

  async loginWithGoogle() {
    const provider = new GoogleAuthProvider();
    await this.afAuth.signInWithPopup(provider);
  }

  async loginWithFacebook() {
    const provider = new FacebookAuthProvider();
    await this.afAuth.signInWithPopup(provider);
  }

  async loginWithTwitter() {
    const provider = new TwitterAuthProvider();
    await this.afAuth.signInWithPopup(provider);
  }

  async loginWithApple() {
    // Apple authentication requires a separate setup
    // You can use the 'firebase/auth' package to handle Apple authentication
    // For more information, see the Firebase documentation
  }

}
