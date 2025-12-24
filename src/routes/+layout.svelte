<script>
  import '../app.css';
  import Sidebar from '../lib/components/sidebar.svelte';
  let { children } = $props();
</script>

<div class="fixed w-screen h-screen bg-background overflow-hidden">
  <Sidebar />
  <div class="flex-1 md:ml-16">
    {@render children()}
  </div>
</div>