<script>
    // export let content;
    import { onMount } from 'svelte';
    import { Splide, SplideSlide } from '@splidejs/svelte-splide';
    export let image_urls;

    let splideOptions = {
        direction: 'ttb',
        // height: '10rem',
        wheel: true,
        type: 'loop',
        perPage: 1,
    };
</script>

<div class="flex w-full h-full items-center justify-center md:py-10 md:px-10">
    <Splide options={{
        direction: 'ttb',
        wheel: true,
        type: 'loop',
        perPage: 1,
    }}>
        {#each image_urls as image_url}
            <SplideSlide src={image_url[0]}>
                <img src={image_url
                } alt="image" class="w-full h-full object-cover md:aspect-9/16 md:rounded-2xl" />
            </SplideSlide>
        {/each}
    </Splide>
</div>