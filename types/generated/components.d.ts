import type { Schema, Struct } from '@strapi/strapi';

export interface ContactPhone extends Struct.ComponentSchema {
  collectionName: 'components_contact_phones';
  info: {
    displayName: 'Phone';
    icon: 'phone';
  };
  attributes: {
    label_ar: Schema.Attribute.String;
    label_en: Schema.Attribute.String;
    number: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ContactSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_contact_social_links';
  info: {
    displayName: 'Social Link';
    icon: 'earth';
  };
  attributes: {
    label: Schema.Attribute.String;
    platform: Schema.Attribute.Enumeration<
      ['whatsapp', 'facebook', 'youtube']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLanguage extends Struct.ComponentSchema {
  collectionName: 'components_shared_languages';
  info: {
    displayName: 'Language';
    icon: 'globe';
  };
  attributes: {
    level_ar: Schema.Attribute.String & Schema.Attribute.Required;
    level_en: Schema.Attribute.String & Schema.Attribute.Required;
    name_ar: Schema.Attribute.String & Schema.Attribute.Required;
    name_en: Schema.Attribute.String & Schema.Attribute.Required;
    percentage: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      >;
  };
}

export interface SharedWorkExperience extends Struct.ComponentSchema {
  collectionName: 'components_shared_work_experiences';
  info: {
    displayName: 'WorkExperience';
    icon: 'briefcase';
  };
  attributes: {
    description_ar: Schema.Attribute.Text;
    description_en: Schema.Attribute.Text;
    images: Schema.Attribute.Media<'images', true>;
    period_ar: Schema.Attribute.String;
    period_en: Schema.Attribute.String;
    place_ar: Schema.Attribute.String;
    place_en: Schema.Attribute.String;
    role_ar: Schema.Attribute.String;
    role_en: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'contact.phone': ContactPhone;
      'contact.social-link': ContactSocialLink;
      'shared.language': SharedLanguage;
      'shared.work-experience': SharedWorkExperience;
    }
  }
}
