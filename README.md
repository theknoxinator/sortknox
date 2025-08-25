# SortKnox

### What is it?

This is intended to be a platform/service to help users with organizing their various to-dos and push them to achieve 
whatever goals they have set for themselves. I set out to make this platform because it is something that I wanted to
have myself, and while there are plenty of other services out there that aim to help users in similar ways, I have never
found them to be what I want to use long term. Most services, at the end of the day, need to make money to maintain
costs and development, so they tend to get bloated with useless stuff or lock the best features behind paywalls. This
platform is for me first and foremost, and if others want to use it, that's great.

This project has 3 main objectives:
1. To make a platform I want to use every day for organizing my life
2. To keep the platform simple with no bloat, it just does what it says on the tin
3. To learn more about the technologies involved

Eventually the plan is to have this hosted where it is publicly available for anyone to use for free, but that's a worry
for when the thing is actually built. Until that time comes I don't care if others pull the code and run it locally for
themselves. There is no license for this application, I have no intention to make any money from it, nothing about this
is going to be evolutionary from a coding standpoint. It's just a side project.

Obviously the name is a play on Fort Knox, meant to be a combination of the idea of "sorting out your life" and my last
name, Knox (as if the username "theknoxinator" didn't already give that away).

## The Grand Plan

Or more simply, "The Feature List." This is the list of all features I want to add to the platform, and time allowing
they will all be added eventually. The features are listed in priority order and include links to the design docs for
each part (also found within this repository).

1. **[Backlog/Projects](docs/backlog.md)** - While technically two different features, they are so interlinked in how I
want the system to work that it doesn't really make sense for them to be separated. These two features combined aim to 
replicate what I used to use Jira for, which is essentially list and track my various hobbies.
   1. The backlog part is effectively a reimplementation of my previous project
      [RandoCube](https://github.com/theknoxinator/rando-cube) but the way I wanted it to be done with fluid 
      categories/tags, dynamic filtering, and a better suggestion engine.
   2. Projects are basically collections of tasks/subtasks that when all completed finish a stated goal. Again, think of
      what project organization services like Jira do, but on a personal level.
   3. Project tasks and backlog items are interacted with the same way, so they are completely interchangeable depending
      on how the user wants to use them. Project tasks are put into the backlog and backlog items can be added to 
      projects.
   4. Examples: Items put into the backlog can be given categories such as "video games", "books", "movies", "albums", 
      etc. A project could be something outside media entirely like, "do taxes" or "implement next SortKnox feature". 
      But a project could also be created out of backlog items like "catch up on MCU" and adding the appropriate movies 
      and TV shows you haven't watched yet to it.
2. **To-Dos** - While structurally no different from a backlog item or project task, the intent of a to-do item is 
something that is more urgent in nature, perhaps something unexpected, that needs to be addressed within a timeframe.
   1. To-dos will be surfaced in the UI higher than anything from the backlog/projects so that the user can be reminded 
      more frequently of what they need to do.
   2. In order to keep a user from abusing the to-do list and just adding everything to it, only 5 items will be shown
      at any time, and will show the highest priority items first (aka those with the shortest deadline).
3. **Daily Tasks** - This is an extension of the to-do list where daily tasks will effectively add a to-do each day that
the task is assigned to with a deadline of that day, so they will naturally float to the top of the priority list.
4. **Meal Planner** - While there are dozens, if not hundreds, of apps out there for finding recipes and tracking your 
food intake, all I really want, once a week, is to have an app that has a list of recipes that I know I like, and can 
output a grocery list of stuff I need to get to make the meals I decide to do that week. That's really all this is meant
to do, it helps you make a grocery list based on the meals you already know you like.
   1. From a UI perspective, there is little overlap between this and the rest of the platform, so it will be more of a
      standalone feature.
   2. As a minor extension of the above, using the meal planner will automatically set a weekly task on your requested
      day to remind you to make the list.
5. **Exercise Tracker** - There are also dozens of apps out there for tracking exercises and such, but they are the
worst in terms of not providing much if you want a free experience, and they have severe feature bloat for people like
me who just want the simple tracking aspect. At the end of the day I just want a way to plan my workouts and track how
many of something I did and how much weight if applicable.
   1. Much like the meal planner, the exercise tracker will be more of a standalone feature, though planned workouts can
      be added to the to-do list similar to daily tasks.
   2. This feature is also one that will benefit the most from being available on the phone, which is far down on the
      priority list. Being able to pull up the workout plan on a phone and enter in what you managed to do before you
      forget is pretty key to making it the most useful.
6. **Notifications** - Once we get to this point, the hope is that the platform will be in a state where hosting it and
making it public is possible. That infrastructure will be make it practical to integrate notifications via email to
start. It would start with sending daily reminders to the user of what priority items that are coming due, plus give
suggestions on other things that could be worked on that day. The website itself would also provide the same information
on login (or refresh).
   1. Emails are the only notifications planned at this point. Mobile notifications will come later with mobile support,
      but there could be other options considered if they are easy to do (like Discord messages via a bot).
7. **Report Cards/Analytics** - This is just a fancy way of saying there will be a way for users to see how good they
are at getting their tasks and goals done. The exact details will need to be hammered out with actual use, but something
like a monthly report that shows progress could be encouraging for users, or motivational if they find they are falling
behind.
8. **Calendar Integration** - For users who want it, it makes sense that being able to allot time blocks for tasks and
such within their existing schedule would be helpful. It also adds another method for notifications by having calendar
events in another app that does notifications.
9. **Mobile Support** - While the normal website itself will be designed to be mobile friendly, this would add full
native support for iOS and Android, meaning that users can get more timely notifications and probably a better UI
experience overall.
10. **Fun extras** - At this point the platform has everything it needs, now we just start adding fun stuff because I
feel like it. At the least a game that is tied into the rest of the platform is planned, but other stuff may come up
too over time.

## Tech Stack

As stated above in the 3 main objectives, a big part of this project is as a learning experience for me. To that end, 
the tech stack I decided on is largely to help fill in gaps in my current experience, while still being a platform that
should be fairly easy to deploy publicly once there is funding to make that happen.

What is mentioned here is basically the core of what I know will be needed. As we get down the feature list there will
probably be additions, particularly once we get to notifications and mobile support. So this document will likely update
as time goes on.

For the time being the intent is to run all components within a Docker container during initial development. This will
likely continue through all development, but deployment strategy will be detailed here once it becomes relevant as I
do not intend to use Docker for the entire production environment.

### Backend

As mentioned before, the core of this platform is essentially a reimplementation of
[RandoCube](https://github.com/theknoxinator/rando-cube) which also implemented a backlog tracker, but that project was
strictly for learning React since that was a skill I needed at the time. To make that the focus, the backend was 
implemented in Spring Boot with no DB support.

For this project, since it is intended for public release at some point, I'm going with something closer to what a real
business would do with a Django application sitting on top of a Postgres database. Not that Spring Boot isn't something
a business would use, I just already know it, but Django is new to me (as of creating this project) and I know it is
heavily used throughout the industry for APIs and business logic. As for why Postgres, it's not new to me, but I just
like it the best of the relational databases, and there's nothing about this platform that would require the features of
a NoSQL database. I feel like the interconnected nature of projects, tasks, backlog items, to-do items, etc. would be
better served with a relational database.

### Frontend

Like the previous project, the frontend is still going to be based on React as it's still relevant, and I'm not aware of
anything newer worth switching to. This time I will be implementing the frontend using Next.js, as much as I personally 
don't see the value in doing so. However, it is extremely popular in real businesses, so it's worth getting used to just
to have that in my toolkit as well.