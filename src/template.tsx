import { Navbar } from '@/components/navbar/Navbar';
import { NavbarResponsive } from '@/components/navbar/NavbarResponsive';

interface TemplateProps {
  children?: any
  token?: string
}

export function Template(props: TemplateProps) {
  return (
    <div>
      <NavbarResponsive token={props.token ? props.token : ''} />
      <div>
        {props.children}
      </div>
    </div>
  );
}
