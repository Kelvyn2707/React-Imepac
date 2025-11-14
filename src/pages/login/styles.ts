import { StyleSheet } from "react-native";

export const style = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 25,
    justifyContent: "center",
  },

  /* ------------------ TOP ------------------ */
  boxTop: {
    alignItems: "center",
    marginBottom: 50,
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 15,
    borderRadius: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },

  subtitle: {
    fontSize: 16,
    color: "#ddd",
    marginTop: 4,
  },

  /* ------------------ MIDDLE ------------------ */
  boxMid: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    color: "#e5d0ff",
    marginBottom: 6,
    marginLeft: 4,
    fontWeight: "500",
  },

  input: {
    width: "100%",
    height: 50,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    fontSize: 16,
    color: "#fff",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },

  /* ------------------ BUTTON ------------------ */
  button: {
    backgroundColor: "#7A00F5",
    height: 50,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,

    shadowColor: "#7A00F5",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 5,
  },

  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  /* ------------------ LINK ------------------ */
  link: {
    marginTop: 15,
    textAlign: "center",
    color: "#c7a6ff",
    fontSize: 15,
    fontWeight: "500",
  },
});
