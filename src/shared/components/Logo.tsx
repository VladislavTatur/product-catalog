import { Link } from 'react-router-dom';

import { ROUTES } from '../constants/links.ts';

export const Logo = () => {
  return (
    <Link to={ROUTES.main} className="select-none text-3xl font-bold no-underline">
      <span className="bg-gradient-to-r from-rose-500 via-sky-500 to-emerald-400 bg-clip-text text-transparent">
        ShopStyle
      </span>
    </Link>
  );
};
