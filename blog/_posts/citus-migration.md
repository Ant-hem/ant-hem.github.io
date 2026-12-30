---
title: Moving 5 TB of analytics data without downtime
date: "2022-04-12"
description: How we rehearsed a Citus migration across 20 machines and caught a PostgreSQL regression before switching traffic.
event: Citus Con
guest: Matthieu Dumont
video: QbojoPywO8g
tags: [PostgreSQL, Citus, Azure]
---

Imagine opening your analytics dashboard after a database migration. The charts load just as quickly as yesterday. But the latest hour of data is missing. Would you call the migration a success?

That’s the trap with testing an analytics system one query at a time. At Algolia, the database behind our Analytics API also had to keep processing new events while customers queried their data.

At Citus Con, Matthieu Dumont and I walked through how we moved that workload from Citus Cloud to Azure. We had about 5 TB spread across 20 machines, and we wanted to keep the API available throughout the move.

## A rehearsal with real consequences

We worked with Microsoft to set up followers on Azure. Having a copy of the data on the destination gave us a way to test the new environment before asking it to serve production traffic.

Two questions guided the rehearsal. Could the dashboard read data fast enough? And could the jobs that aggregate events into summaries finish their work in time for the next run?

[Jump to the migration preparation at 7:00](https://www.youtube.com/watch?v=QbojoPywO8g&t=420s)

## When a faster query starts too slowly

Some of our write-heavy rollup jobs took about twice as long on the new cluster. We used `pg_stat_statements` to identify expensive statements and `EXPLAIN ANALYZE` to see where the time went.

The surprise was PostgreSQL’s just-in-time compilation. Compiling parts of a query can save time as the database processes rows. But every execution has to earn back the time spent compiling. For these jobs, the arithmetic didn’t work out. Disabling JIT resolved the regression.

There’s a useful way to put that slowdown in perspective. A job that normally takes six minutes and runs every ten has four minutes to spare. Double its runtime and it falls two minutes further behind on every run. A dashboard can keep answering queries quickly while the data quietly gets older.

## The cutover

We wrote down the sequence of operations ahead of time and monitored the system as we worked through it. Each cluster took roughly 40 minutes to switch over. The API stayed available during that time.

[Watch the cutover walkthrough at 18:57](https://www.youtube.com/watch?v=QbojoPywO8g&t=1137s) or [skip to our takeaways at 21:28](https://www.youtube.com/watch?v=QbojoPywO8g&t=1288s).

If you’re planning a similar move, pick a chart your users rely on. Trace it backwards from the query that draws it to the jobs that make the numbers current. That gives you a concrete list of things to test before the switch.
