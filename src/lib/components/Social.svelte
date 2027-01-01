<script lang="ts">
    let { icon: Icon, name, url } = $props();
</script>

<a href={url} target="_blank" rel="noopener noreferrer" class="flex items-center gap-2">
    <Icon />
    <p>{name}</p>
</a>
