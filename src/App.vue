<template>
  <div id="app">
    <notifications position='bottom right' />
    <navbar v-if='showNavbar' />
    <router-view v-if='initialized' />
  </div>
</template>

<script lang="ts">
import {Vue, Component, Watch} from 'vue-property-decorator';
import Navbar from '@/components/Navbar.vue';
import { hauth } from './services/hauth';

@Component({
  components: {
    Navbar,
  }
})
export default class App extends Vue {
  private showNavbar = true;

  private initialized = false;

  private async created() {
    if (hauth.isCallback()) {
      try {
        const returnTo = await hauth.handleCallback();
        await this.$router.replace(returnTo === '/' ? {name: 'Dashboard'} : returnTo);
      } catch (e) {
        this.$notify({type: 'error', title: 'Sign-in failed', text: (e as Error).message});
        await this.$router.replace({name: 'Home'});
      }
    }

    hauth.onChange(() => this.$store.dispatch('fetchUser'));

    if (await hauth.getSession()) {
      await this.$store.dispatch('fetchUser');
    }

    this.initialized = true;
  }
}
</script>

<style lang="scss">

#app {
  font-family: Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;

  height: 100%;
}

#nav {
  padding: 30px;

  a {
    font-weight: bold;
    color: #2c3e50;

    &.router-link-exact-active {
      color: #42b983;
    }
  }
}
</style>
