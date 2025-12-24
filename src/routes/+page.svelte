<script>
    import Feed from '$lib/components/feed.svelte';
    let image_sample = [
        "https://mblogthumb-phinf.pstatic.net/MjAxODExMTNfMjEx/MDAxNTQyMDg3MzA2MDM4.khN5qTTAXb5xntdIQ2NLTEmHG-n_vjUa9N9JOS0jHCMg.GnKkxHkHki9fNbZw7WKlyQugeNZwWPOUGsbwfgkKZzwg.JPEG.kdhnim/%EC%9D%8C%EC%8B%9D%EC%82%AC%EC%A7%84%EC%B4%AC%EC%98%81_%ED%99%8D%EB%8C%80_%EC%9B%94%EA%B3%84%EC%88%98%EC%8B%9D%EB%8B%B932%EC%82%BC%EC%84%A0%EB%B3%B6%EC%9D%8C%EB%B0%A5_%EA%B3%A0%EA%B8%B0_%EC%84%B8%EB%A1%9C2.jpg?type=w800",
        "https://cdn.weeklytoday.com/news/photo/202010/313991_314808_5812.jpg",
        "https://lh3.googleusercontent.com/proxy/YPQ8wdYuCbfGjedd-TDueWJ3_bnly8lynR3LsrVdSy6BltN3ERoMyzizuUOifkJfbYgaTheo2n8pfacz9jPKCIRrHtrRo9TnBYpGwb2zflw"
    ]
</script>

<div class="flex md:w-screen h-screen items-center justify-center">
    <Feed image_urls={image_sample} />
</div>
