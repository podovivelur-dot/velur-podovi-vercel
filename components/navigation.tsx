import type {ComponentProps} from 'react';
// Native document navigation is intentional. It works with both Next.js and
// the published Worker, including keyboard, new-tab and no-JavaScript use.
export default function Link(props:ComponentProps<'a'>){return <a {...props}/>}
