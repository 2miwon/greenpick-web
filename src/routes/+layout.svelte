<script>
  import '../app.css';
  import Sidebar from '../lib/components/sidebar.svelte';
  let { children } = $props();
</script>

<div class="flex w-screen h-screen bg-background">
  <Sidebar />
  <div class="flex-1 ml-16">
    {@render children()}
  </div>
</div>