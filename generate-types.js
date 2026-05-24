import fs from 'fs';
import path from 'path';

const basePath = path.join('e:', 'Projects', 'manaakhz', 'backend', 'src', 'api');

const contentTypes = [
  {
    name: 'about',
    singular: 'about',
    plural: 'abouts',
    kind: 'singleType',
    schema: {
      "kind": "singleType",
      "collectionName": "abouts",
      "info": {
        "singularName": "about",
        "pluralName": "abouts",
        "displayName": "About"
      },
      "options": {
        "draftAndPublish": true
      },
      "pluginOptions": {},
      "attributes": {
        "name": { "type": "string" },
        "title_ar": { "type": "string" },
        "title_en": { "type": "string" },
        "bio_ar": { "type": "text" },
        "bio_en": { "type": "text" },
        "birth_date": { "type": "date" },
        "nationality": { "type": "string" },
        "skills": { "type": "json" },
        "photo": {
          "type": "media",
          "multiple": false,
          "required": false,
          "allowedTypes": ["images"]
        }
      }
    }
  },
  {
    name: 'design',
    singular: 'design',
    plural: 'designs',
    kind: 'collectionType',
    schema: {
      "kind": "collectionType",
      "collectionName": "designs",
      "info": {
        "singularName": "design",
        "pluralName": "designs",
        "displayName": "Design"
      },
      "options": {
        "draftAndPublish": true
      },
      "pluginOptions": {},
      "attributes": {
        "title_ar": { "type": "string" },
        "title_en": { "type": "string" },
        "description_ar": { "type": "text" },
        "description_en": { "type": "text" },
        "slug": {
          "type": "uid",
          "targetField": "title_ar"
        },
        "category": {
          "type": "enumeration",
          "enum": ["power", "arduino", "basic", "other"]
        },
        "date": { "type": "date" },
        "images": {
          "type": "media",
          "multiple": true,
          "required": false,
          "allowedTypes": ["images"]
        }
      }
    }
  },
  {
    name: 'post',
    singular: 'post',
    plural: 'posts',
    kind: 'collectionType',
    schema: {
      "kind": "collectionType",
      "collectionName": "posts",
      "info": {
        "singularName": "post",
        "pluralName": "posts",
        "displayName": "Post"
      },
      "options": {
        "draftAndPublish": true
      },
      "pluginOptions": {},
      "attributes": {
        "title_ar": { "type": "string" },
        "title_en": { "type": "string" },
        "content_ar": { "type": "richtext" },
        "content_en": { "type": "richtext" },
        "slug": {
          "type": "uid",
          "targetField": "title_ar"
        },
        "date": { "type": "date" },
        "tags": { "type": "string" },
        "images": {
          "type": "media",
          "multiple": true,
          "required": false,
          "allowedTypes": ["images"]
        }
      }
    }
  },
  {
    name: 'contact-info',
    singular: 'contact-info',
    plural: 'contact-infos',
    kind: 'singleType',
    schema: {
      "kind": "singleType",
      "collectionName": "contact_infos",
      "info": {
        "singularName": "contact-info",
        "pluralName": "contact-infos",
        "displayName": "ContactInfo"
      },
      "options": {
        "draftAndPublish": true
      },
      "pluginOptions": {},
      "attributes": {
        "email": { "type": "email" },
        "phone": { "type": "string" },
        "location_ar": { "type": "string" },
        "location_en": { "type": "string" }
      }
    }
  },
  {
    name: 'social-link',
    singular: 'social-link',
    plural: 'social-links',
    kind: 'collectionType',
    schema: {
      "kind": "collectionType",
      "collectionName": "social_links",
      "info": {
        "singularName": "social-link",
        "pluralName": "social-links",
        "displayName": "SocialLink"
      },
      "options": {
        "draftAndPublish": true
      },
      "pluginOptions": {},
      "attributes": {
        "platform": {
          "type": "enumeration",
          "enum": ["twitter", "linkedin", "github", "instagram"]
        },
        "url": { "type": "string" },
        "label": { "type": "string" }
      }
    }
  }
];

contentTypes.forEach(ct => {
  const apiPath = path.join(basePath, ct.name);
  const schemasPath = path.join(apiPath, 'content-types', ct.name);
  const controllersPath = path.join(apiPath, 'controllers');
  const routesPath = path.join(apiPath, 'routes');
  const servicesPath = path.join(apiPath, 'services');

  [schemasPath, controllersPath, routesPath, servicesPath].forEach(dir => {
    fs.mkdirSync(dir, { recursive: true });
  });

  fs.writeFileSync(path.join(schemasPath, 'schema.json'), JSON.stringify(ct.schema, null, 2));

  fs.writeFileSync(path.join(controllersPath, `${ct.name}.ts`), `/**
 * ${ct.name} controller
 */
import { factories } from '@strapi/strapi';
export default factories.createCoreController('api::${ct.name}.${ct.singular}');
`);

  fs.writeFileSync(path.join(servicesPath, `${ct.name}.ts`), `/**
 * ${ct.name} service
 */
import { factories } from '@strapi/strapi';
export default factories.createCoreService('api::${ct.name}.${ct.singular}');
`);

  fs.writeFileSync(path.join(routesPath, `${ct.name}.ts`), `/**
 * ${ct.name} router
 */
import { factories } from '@strapi/strapi';
export default factories.createCoreRouter('api::${ct.name}.${ct.singular}');
`);

  console.log(`Created ${ct.name} API`);
});
