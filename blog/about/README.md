# About me

Hi, I’m Antoine Hémery, a Principal Software Engineer at [Algolia](https://www.algolia.com/) based in the Paris area. I work on how our search engine finds and ranks results, and what it takes to keep it fast in production.

I joined Algolia in 2018 to work on the libraries developers use to call our API. A year later, I moved to the other side of that API and started working on the C++ search engine. I became a Staff Engineer in 2022 and a Principal Engineer in April 2026.

## Inside the search engine

One of the first features I led was **Relevant Sort**. It tackles a question you’ve probably run into while shopping online. When you sort by price, how do you keep cheap but barely relevant products from taking over the first page?

Later, I designed and led the development of the **vector retrieval engine** behind Algolia’s NeuralSearch. Part of the design work was figuring out how we’d test it on live traffic and measure the impact on latency and infrastructure costs.

I also led the move to **ARM-based servers** for search workloads. Together with our infrastructure team, I benchmarked the new machines before we rolled them out across the fleet.

## Writing and talks

### How unintended double encryption crippled our search engine performance

Why was our search engine doing the same encryption work twice? I wrote about the investigation for Algolia and presented it at Algolia DevCon in 2025.

[Read the article on Algolia](https://www.algolia.com/cms/render/live/en/sites/www/home/blog/engineering/blogentry/unintended-double-encryption.html) · [Watch the talk](https://www.youtube.com/watch?v=XVkd2yVeev0)

### Migrating a 5 TB Citus cluster with zero downtime

At Citus Con in 2022, Matthieu Dumont and I shared how we moved Algolia’s analytics database across providers while keeping it available. We covered how we rehearsed the cutover and why some write-heavy jobs took twice as long in the new environment.

[Watch our Citus Con talk](https://www.youtube.com/watch?v=QbojoPywO8g)

## Open source

I rewrote Algolia’s [C#](https://github.com/algolia/algoliasearch-client-csharp) and [Java](https://github.com/algolia/algoliasearch-client-java-2) API clients and helped maintain the [Scala client](https://github.com/algolia/algoliasearch-client-scala). I’ve been a member of the [.NET Foundation](https://dotnetfoundation.org/) since 2019.

You can find more of my work on [GitHub](https://github.com/Ant-hem/), including the [source for this blog](https://github.com/Ant-hem/ant-hem.github.io/).

If you’ve run into a similar performance problem or have a question about a talk, [say hello on LinkedIn](https://www.linkedin.com/in/antoinehemery/).
