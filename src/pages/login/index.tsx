import React from "react";
import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { style } from "./styles";
import Logo from "../../assets/logo-purple.png";

export default function Login() {
  return (
    <LinearGradient
      colors={["#1B0034", "#3D007A", "#6C00B8"]}
      style={style.container}
    >
      <View style={style.boxTop}>
        <Image source={Logo} style={style.logo} />
        <Text style={style.title}>Bem-vindo!</Text>
        <Text style={style.subtitle}>Faça login para continuar</Text>
      </View>

      <View style={style.boxMid}>
        <Text style={style.label}>E-mail</Text>
        <TextInput
          style={style.input}
          placeholder="Digite seu e-mail"
          placeholderTextColor="#aaa"
        />

        <Text style={style.label}>Senha</Text>
        <TextInput
          style={style.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#aaa"
          secureTextEntry
        />

        <TouchableOpacity style={style.button}>
          <Text style={style.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <Text style={style.link}>Esqueceu a senha?</Text>
      </View>
    </LinearGradient>
  );
}
