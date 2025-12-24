<script>
    import { FaceGrinStarsOutline,  HomeOutline, SearchOutline, PlusOutline, BellOutline, UserOutline, AlignJustifyOutline } from 'flowbite-svelte-icons';
    import { goto } from '@sveltejs/kit';
    import { page } from '$app/stores';
    import { get } from 'svelte/store';

    let currentPath = '';
    $: currentPath = get(page).url.pathname;

    export let menu = [
        { name: 'Home', url: '/', icon: HomeOutline },
        { name: 'Search', url: '/search', icon: SearchOutline }, // include map
        { name: 'Upload', url: '/upload', icon: PlusOutline },
        { name: 'Notification', url: '/notification', icon: BellOutline }, // include message
        { name: 'Profile', url: '/profile', icon: UserOutline }
    ];
</script>

<nav class="flex md:flex-col flex-row md:h-screen h-14 md:w-16 fixed bottom-0 md:top-0 left-0 bg-primary text-white rounded-t-xl md:rounded-r-2xl md:rounded-t-none w-full justify-between">
    <div class="items-center justify-center h-16 md:w-16 hidden md:flex">
        <!-- <img src="/logo.svg" alt="logo" class="w-8 h-8" /> -->
        <svelte:component this={FaceGrinStarsOutline} class="w-8 h-8" />
    </div>
    <div class="flex flex-row md:flex-col items-center md:justify-center flex-1 justify-between md:px-0">
        {#each menu as item}
            <a 
                class="flex w-full h-full md:h-16 items-center justify-center md:y-2 md:py-4 hover:bg-primary200 rounded-lg"
                class:bg-primary200={currentPath === item.url}
                href={currentPath === item.url ? null : item.url}
                >
                <svelte:component this={item.icon} class="w-6 h-6" />
            </a>
        {/each}
    </div>
    <div class="items-center justify-center h-16 md:w-16 hidden md:flex mb-4 hover:bg-primary200 rounded-lg">
        <svelte:component this={AlignJustifyOutline} class="w-8 h-8" />
    </div>
</nav>