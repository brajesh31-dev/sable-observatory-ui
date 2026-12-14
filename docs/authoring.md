# Application authoring

Use browser-only imports and await registration in an SSR/client adapter before applying properties. The client owns UI persistence and event validation.

~~~js
import '@brajesh31-dev/sable-observatory-ui-occultation-mask';
await customElements.whenDefined('sable-occultation-mask');
const control = document.querySelector('sable-occultation-mask');
const lifecycle = new AbortController();
control.separation = 80;
control.addEventListener('observatory-change', ({detail}) => {
  console.log(detail.coverage + '% of the demo disc covered');
}, {signal:lifecycle.signal});
// On route teardown use lifecycle.abort().
~~~

A pointer/range preview and a committed input are distinct. Setting a property updates local state without rebroadcasting. Transit clock actions are explicit methods and do emit. Never infer permission, state of actual equipment or observation quality from a visual effect. See [API and event payloads](components.md).
