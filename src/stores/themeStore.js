import { defineStore } from "pinia";
import { ref } from "vue";

export const useThemeStore = defineStore("themeStore", () => {
  // state
  const theme = ref("dark");

  // actions
  function setTheme(newTheme) {
    theme.value = newTheme;
    document.body.setAttribute("data-bs-theme", newTheme);
  }

  return {
    theme,
    setTheme,
  };
}, {
  persist: true,
});
/*
import { defineStore } from "pinia";

export const useThemeStore = defineStore("themeStore",{
    state:()=>{
        theme:"dark"
    },

    actions:{
        setTheme(newTheme){
            this.theme = newTheme;
            const bodyElement = document.body;
            bodyElement.setAttribute("data-bs-theme",newTheme);
        }
    }
});*/