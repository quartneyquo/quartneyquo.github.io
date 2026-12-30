// Public stories and fictional exercises stay separate. An exercise describes
// the consequences of a choice, never a grade or a claim about a real visitor.
export const challenges = {
  pearle: {
    title:'Who turns the group chat into a trip?',
    brief:'One friend sends you an Instagram post about the Louvre. Another sends a lunch spot. Now there are dozens of links in the chat and everyone’s asking you for the Paris itinerary.',
    goal:'Share the planning work and leave room to change your minds.',
    desk:'Design a trip planner',
    groups:[
      {key:'unit', question:'What should the tool make from the posts?', options:[
        ['links','A shared folder','Keep the posts in one place.'],
        ['day','A complete day','Write the itinerary in one go.'],
        ['stops','Separate activities','Pull out a place and an activity per post.']
      ]},
      {key:'editor',question:'Who can change the plan?',options:[
        ['lead','One organizer'],['all','Any friend']
      ]}
    ],
    surprise:'The Louvre is sold out.',
    situation:'A friend suggests Musée d’Orsay instead. Your table in Le Marais is booked for 12:30, and the organizer is on a flight.',
    reflect:['Who can change the morning while the organizer is offline?','How do you keep the lunch reservation and the evening walk intact?'],
    review({unit,editor}){
      const shared=editor==='all'
      const [first,impact,compare]={
        links:['New link in the folder','You saved the source, but someone still has to open both posts, check the times and update the plan.','You kept the original posts together. I took the extra step of pulling the place and activity out of each caption.'],
        day:['New itinerary to review','A new day is quick to generate. Someone has to check whether the new version kept the 12:30 reservation.','You got the group to a full draft quickly. I wanted the next edit to be just as quick, even if only one friend changed their mind.'],
        stops:['One stop to replace','The morning has its own entry. Changing the museum can leave the 12:30 reservation and evening walk untouched.','We both made each activity editable. I also wanted a friend to be able to say “I’d skip the museum” without taking it off the itinerary for everyone.']
      }[unit]
      return {
        trace:[['Morning', first],['Lunch',unit==='day'?'Check the new draft':'12:30 · Le Marais'],['Who can act',shared?'Any friend':'Organizer offline']],
        effects:[['Changing the museum',impact],['The group chat',shared?'The friend who found the alternative can make the edit right away. The group can check the change together.':'One person has the final say. Everyone else has to wait until the organizer lands.']],
        comparison:[compare,shared?'With shared editing, the friend who found the Musée d’Orsay can take care of the swap while you’re in the air.':'You kept one person in charge. I let friends edit the trip together so the planner could step away.']
      }
    }
  },
  nvidia: {
    title:'Can you turn this request into an order?',
    brief:'A software order takes two hours. The request uses years, but the order form asks for months. Only a few people know how the fields match up.',
    goal:'Try a sample renewal for 12 seats over 2 years. Decide what to do when a detail is missing.',
    desk:'Fill in the sample order',
    groups:[
      {key:'fields',question:'Renew 12 seats for 2 years',numbers:[['seats','Seats'],['months','Term in months']]},
      {key:'missing',question:'What if the next request leaves out the term?',options:[
        ['last','Carry over the previous term','Reuse the last order as a template.'],
        ['ask','Pause and ask','Confirm the term with the requester.'],
        ['year','Set a standard term','Use one year for incomplete requests.']
      ]}
    ],
    surprise:'One detail is missing.',
    situation:'The first sample asks for 12 seats for two years. The next one just says “Renew 15 seats.” The requester hasn’t said how long.',
    reflect:['What rule could handle the first request the same way every time?','Which part of the second request would you send back for clarification?'],
    review({seats,months,missing}){
      const qty=Number(seats),term=Number(months)
      const checks=[
        qty===12?'The seat count stays at 12.':`You entered ${qty} seats. The request calls for 12, regardless of the license length.`,
        term===24?'Two years converts to 24 months.':`You entered ${term} ${term===1?'month':'months'}. Two years times 12 gives 24 months.`
      ]
      const [next,impact,compare]={
        last:[`${term} ${term===1?'month':'months'} copied`,'Copying is fast, but the last order is for a different request. There’s no evidence the new term matches it.','A previous value makes a useful suggestion. I’d leave it unconfirmed until someone checks the second request.'],
        ask:['Needs confirmation','You can keep the 15 seats and ask for just the term. The order waits, but nobody has to guess.','We agree on where to pause in this example. A missing term calls for a person to confirm it.'],
        year:['12 months assumed','Everyone gets the same default. Without a stated policy or a confirmed term, it could be the wrong renewal.','A default would need a policy behind it. For this example, I’d check the missing term before using a value.']
      }[missing]
      return {
        trace:[['Order 1',`${qty} ${qty===1?'seat':'seats'} · ${term} ${term===1?'month':'months'}`],['Order 2','15 seats'],['Term',next]],
        effects:[['The first order',checks.join(' ')],['The follow-up',impact]],
        comparison:[qty===12&&term===24?'You matched both fields. I wanted the next teammate to get the same answer without doing the conversion by hand.':'You had to interpret two fields yourself. I mapped those translations with the specialists so each teammate could use the same rules.',compare]
      }
    }
  },
  valley: {
    title:'Who gets to start building?',
    brief:'You’re planning Build What You Love. One person has never been to a hackathon. Another team is ready to code. A third builder can’t make it to San Francisco.',
    goal:'In this exercise, you can staff two activities for the first half hour. Make a place for people joining from home, too.',
    desk:'Plan the opening',
    groups:[
      {key:'rooms',question:'Choose two activities to run at the same time',pick:2,options:[
        ['workshop','Tool workshop'],['build','Open build tables'],['teams','Team matching'],['mentor','Mentor desk']
      ]},
      {key:'remote',question:'How can someone join from home?',options:[
        ['live','Live online room','Connect while teams are working.'],
        ['recap','Send a recording','Let people follow at their own pace.']
      ]}
    ],
    surprise:'Three builders arrive at once.',
    situation:'One needs help getting a project running. One team wants the full 30 minutes to code. A builder at home wants to work alongside everyone else.',
    reflect:['Which builder gets support immediately and who has to wait?','Can the remote builder contribute before the first half hour is over?'],
    review({rooms,remote}){
      const build=rooms.includes('build'),live=remote==='live'
      const workshop=rooms.includes('workshop'),mentor=rooms.includes('mentor')
      const support=workshop&&mentor?'both':workshop?'workshop':mentor?'mentor':'teams'
      const [start,help]={
        both:['Workshop or mentor','A group lesson and individual help cover different needs.'],
        workshop:['Guided workshop','A workshop gives beginners a concrete first step.'],
        mentor:['One-on-one help','A mentor can help with a specific roadblock, though others may have to wait.'],
        teams:['Find a teammate','Team matching gives newcomers company, but there’s no dedicated help with setup.']
      }[support]
      const ready=build?'The ready team can get going right away.':'There’s no dedicated place for the ready team to work during that half hour.'
      const online=live
        ?'A remote builder can join a conversation as decisions happen. Someone needs to welcome them online.'
        :'The recording works across time zones, but the builder misses the chance to contribute to a live project.'
      let opening
      if(rooms.includes('teams')){
        opening=build
          ?'Your matchmaker can help a solo builder find a team. I wanted a way to get help with setup even if nobody on that team had used the tools before.'
          :'You made it easier to find teammates and get started. I also wanted a team that arrived together to be able to get straight to work.'
      }else{
        opening=build
          ?'We both protected build time while offering help. I included both workshops and mentors so people could choose how to get unstuck.'
          :'You offered both kinds of help. I wanted an experienced team to feel just as welcome skipping both, so we made them optional.'
      }
      return {
        trace:[['First build',start],['Ready team',build?'30 minutes to code':'No build table yet'],['From home',live?'Live room':'Recording later']],
        effects:[['In the room',help+' '+ready],['From home',online]],
        comparison:[opening,live
          ?'We both gave remote participants a way to join while teams were deciding what to build.'
          :'You made it possible to catch up later. I also wanted people outside the Bay Area to participate while teams were building.']
      }
    }
  },
  village: {
    title:'What’s behind that little door?',
    brief:'A visitor is looking for a budgeting app in Paca Village. PacaMoney lives in a tiny cottage, but the roof tells them very little about what’s inside.',
    goal:'Help someone decide whether to open the app without making them leave the village first.',
    desk:'Design the preview',
    groups:[
      {key:'items',question:'Choose two things to put inside the door',pick:2,options:[
        ['text','A short description'],['image','A sample budget'],['motion','A walkthrough']
      ]},
      {key:'link',question:'When can visitors open the app?',options:[
        ['anytime','Right away','Let them skip the preview.'],
        ['after','After the preview loads','Show everyone the same introduction.']
      ]}
    ],
    surprise:'The walkthrough won’t play.',
    situation:'A visitor on a slow connection can load words and still images. The animation never starts. They want to see how the app shows spending by category.',
    reflect:['Without motion, can someone still tell what a budget looks like?','What has to finish loading before the visitor can open the app?'],
    review({items,link}){
      const image=items.includes('image'),motion=items.includes('motion'),direct=link==='anytime'
      const [visible,impression,compare]=!motion?[
        'Text and sample budget',
        'The visitor can read the description and see the budget. There’s no loading issue, but they can’t watch what happens after a tap.',
        'We both included a still. I also wanted to show what changes after a tap, so I added a short, pausable walkthrough.'
      ]:image?[
        'Sample budget',
        'The sample still shows how the numbers are laid out, even though the walkthrough failed.',
        'We both gave the visitor a way to see the numbers without motion. I use that same still when someone prefers less animation.'
      ]:[
        'Description only',
        'The words tell the visitor what the app does. Without an image, they have to imagine how the numbers look.',
        'You used words to cover a missing walkthrough. I kept a picture too, so visitors could judge the layout for themselves.'
      ]
      const delay=direct?'Available immediately':motion?'Waiting for motion':'After text and image'
      const access=direct?'The visitor can open PacaMoney whenever they’re ready, even on this connection.':motion
        ?'Your link waits for the whole preview. One broken animation now keeps the visitor out of the app.'
        :'Both pieces can load here. Someone who already knows the app still has to wait for the picture.'
      return {
        trace:[['Visible',visible],['Motion',motion?'Couldn’t load':'None requested'],['App link',delay]],
        effects:[['First impression',impression],['Getting in',access]],
        comparison:[compare,direct
          ?'We both let people go straight to the app.'
          :'You asked everyone to see the introduction first. I kept the link independent so a slow preview couldn’t block a return visit.']
      }
    }
  },
  sketchbook: {
    title:'When has someone seen the whole trail?',
    brief:'There are six stops in my portfolio. People can scroll back, skip around and come back another day. There’s a postcard waiting at the end.',
    goal:'Give visitors the postcard when they’ve explored all six places, in any order.',
    desk:'Make the trail rules',
    groups:[
      {key:'rule',question:'When does the stamp count go up?',options:[
        ['each','On every arrival','Count a return to the same stop.'],
        ['change','When the stop changes','Ignore back-to-back visits to one place.'],
        ['unique','On the first visit to each place','Remember which places have a stamp.']
      ]},
      {key:'save',question:'Where does progress live?',options:[
        ['page','This page only'],['browser','In this browser']
      ]}
    ],
    surprise:'A visitor doubles back.',
    situation:'They visit AI Valley twice, then NVIDIA, AI Valley again, Pearle, Bakes and Village. They close the page and visit About tomorrow in the same browser.',
    reflect:['Would they earn the postcard before seeing About?','What does your design have to remember between visits?'],
    review({rule,save}){
      const visits=['AI Valley','AI Valley','NVIDIA','AI Valley','Pearle','Bakes','Village']
      const counted=visits.filter((stop,i)=>rule==='each'||(rule==='change'?visits[i-1]!==stop:visits.indexOf(stop)===i))
      const saved=save==='browser',distinct=rule==='unique'
      const tomorrow=(saved?counted.length:0)+1
      const returning={
        unique:'AI Valley gets one stamp across three visits. The visitor still needs About to reach six.',
        each:'The third visit to AI Valley counts too. The visitor earns a postcard at Bakes, with two places left to see.',
        change:'You caught the immediate repeat. Returning to AI Valley after NVIDIA still counts, so the postcard appears one stop early.'
      }[rule]
      const morning=!saved
        ?'Closing the page clears the count. Even after seeing every place, the visitor has just one stamp.'
        :distinct?'The browser kept yesterday’s five places. About completes the set, and the postcard appears right on time.'
          :'The browser kept the repeats, too. The visitor has more stamps than there are stops.'
      return {
        trace:[
          ['Before closing',`${counted.length} stamps · ${new Set(visits).size} places`],
          ['Postcard',counted.length<6?'Still waiting':`Unlocked at ${counted[5]}`],
          ['After About',`${tomorrow} ${tomorrow===1?'stamp':'stamps'}`]
        ],
        effects:[['The return trip',returning],['The next morning',morning]],
        comparison:[
          distinct?'We both treated each place as one stamp. I used the list of places to show which stop was missing, too.'
            :'You tracked visits. I tracked the places themselves so a repeat could never fill another place’s spot.',
          saved?'We both kept progress on this browser. A new device still starts a new trail.'
            :'Your rule gives everyone a fresh start. I saved the places in the browser so someone could finish the walk tomorrow.'
        ]
      }
    }
  }
}

export function canTest(c,draft){
  if(draft.write)return Boolean(draft.text.trim())
  return c.groups.every(({key,options,numbers,pick})=>{
    if(numbers)return numbers.every(([field])=>/^[1-9][0-9]{0,2}$/.test(draft.values[field]))
    const value=draft.values[key]
    const valid=v=>options.some(([id])=>id===v)
    return pick?Array.isArray(value)&&value.length===pick&&new Set(value).size===pick&&value.every(valid):valid(value)
  })
}

// A written idea is only shown verbatim beside the scenario. Never infer
// decisions from the text or insert it into an HTML string.
export function testPlan(c,draft){
  if(!canTest(c,draft))return null
  if(draft.write)return {summary:draft.text.trim(),questions:c.reflect}
  const v=draft.values
  const parts=c.groups.flatMap(({key,numbers,options,pick})=>{
    if(numbers)return numbers.map(([id])=>`${v[id]} ${id==='seats'?'seat':'month'}${Number(v[id])===1?'':'s'}`)
    const selected=pick?v[key]:[v[key]]
    return options.filter(([id])=>selected.includes(id)).map(([,label])=>label)
  })
  return {summary:parts.join(' · '),...c.review(v)}
}
