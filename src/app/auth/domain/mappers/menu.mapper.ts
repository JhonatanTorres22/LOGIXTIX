import { NavigationItem } from "src/app/@theme/types/navigation";
import { Menu, RootMenu, SubMenu } from "../models/menu.model";
import { sub } from "date-fns";

export class MenuMapper {
    
  static mapRootMenuToNavigation(rootMenus: RootMenu[]): NavigationItem[] {
    return [
      {
        id: 'navigation',
        title: 'Navigation',
        type: 'group',
        icon: 'icon-navigation',
        children: rootMenus[0].menus.map(MenuMapper.mapMenuToNavigation)
      }
    ];
  }

  static mapMenuToNavigation(menu: Menu): NavigationItem {
    const subMenusConUrl = menu.subMenus.filter(s => s.urlSubMenu !== 'none');

    // Si NO tiene submenus válidos → es ITEM
    const esCollapse = subMenusConUrl.length > 0;

    return {
      id: menu.tituloMenu.replace(/\s+/g, '-').toLowerCase(),
      title: menu.tituloMenu,
      type: esCollapse ? 'collapse' : 'item',
      icon: menu.iconoMenu !== 'none' ? menu.iconoMenu : undefined,
      url: !esCollapse ? `/${menu.urlMenu}` : undefined,   // si es collapse, NO lleva url
      classes: 'nav-item',
      breadcrumbs: false,
      target: false,
      children: esCollapse
        ? subMenusConUrl.map(MenuMapper.mapSubMenuToNavigation)
        : []
    };
  }

  static mapSubMenuToNavigation(subMenu: SubMenu): NavigationItem {
    return {
      id: subMenu.tituloSubMenu.replace(/\s+/g, '-').toLowerCase(),
      title: subMenu.tituloSubMenu,
      type: 'item',
      url: `/${subMenu.urlSubMenu}`,
      icon: subMenu.iconoSubMenu !== 'none' ? subMenu.iconoSubMenu : undefined,
      classes: 'nav-item',
      breadcrumbs: false,
      target: false
    };
  }
}