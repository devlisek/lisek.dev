<script lang="ts">
    import Social from '$lib/components/Social.svelte';
    import { SiBluesky, SiGithub, SiLogmein } from '@icons-pack/svelte-simple-icons';
    import favicon from '$lib/assets/favicon.svg';

    let { data } = $props();

    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const dateFormatter = new Intl.DateTimeFormat('en-GB', {
        dateStyle: 'medium',
        timeStyle: 'short'
    });

    const UNITS: [Intl.RelativeTimeFormatUnit, number][] = [
        ['year', 60 * 60 * 24 * 365],
        ['month', 60 * 60 * 24 * 30],
        ['week', 60 * 60 * 24 * 7],
        ['day', 60 * 60 * 24],
        ['hour', 60 * 60],
        ['minute', 60],
        ['second', 1]
    ];

    let now = $state(Date.now());

    $effect(() => {
        const id = setInterval(() => {
            now = Date.now();
        }, 60_000);

        return () => clearInterval(id);
    });

    function formatRelativeTime(iso: string): string {
        const diffSeconds = Math.round((new Date(iso).getTime() - now) / 1000);
        for (const [unit, seconds] of UNITS) {
            if (Math.abs(diffSeconds) >= seconds || unit === 'second') {
                return rtf.format(Math.round(diffSeconds / seconds), unit);
            }
        }
        return rtf.format(0, 'second');
    }
</script>

<style>
    time {
        position: relative;
        align-self: flex-end;
        bottom: -2rem;
        font-size: 0.75rem;
        color: #888;
        background-color: #000;
        padding: 0.5rem;
    }

    .post {
        margin-top: 1rem;
        margin-bottom: 1rem;
        padding: 1rem;
        border: 1px solid #ccc;
        transition: background-color 0.3s ease;
    }

    .post p {
        margin-bottom: -2rem;
    }
</style>

<img src={favicon} alt="Favicon" class="self-center justify-self-center col-span-2" style="width: 100%;" />

<div class="flex flex-col self-center justify-center gap-1 col-span-2">
    <h1 class="text-4xl font-bold">Beyond just development.</h1>
    <p>Mobile developer, porting engineer, open-source contributor.</p>
    <br />
    <h2 class="text-2xl font-bold">Social</h2>
    <Social icon={SiGithub} name="GitHub" url="https://github.com/devlisek" />
    <Social icon={SiLogmein} name="LinkedIn" url="https://linkedin.com/in/camille-lisek" />
    <Social icon={SiBluesky} name="Bluesky" url="https://bsky.app/profile/ohlisek.bsky.social" />
</div>

<div class="flex flex-col">
    {#each data.posts as post (post.url)}
        <a href={post.url} target="_blank" rel="noopener noreferrer">
            <div class="post flex flex-col self-center justify-center">
                <p>{post.text}</p>
                <time datetime={post.createdAt} title={dateFormatter.format(new Date(post.createdAt))}>
                    {formatRelativeTime(post.createdAt)}
                </time>
            </div>
        </a>
    {/each}
</div>
