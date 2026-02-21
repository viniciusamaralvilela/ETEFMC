package com.example;

import org.hibernate.SessionFactory;
import org.hibernate.cfg.Configuration;

public class HibernateUtil {

    // SessionFactory criada uma vez para o projeto inteiro
    private static final SessionFactory sessionFactory = buildSessionFactory();

    private static SessionFactory buildSessionFactory() {
        try {
            // Carrega as configurações do arquivo hibernate.cfg.xml
            return new Configuration().configure().buildSessionFactory();

        } catch (Throwable ex) {
            // Caso dê erro ao configurar o Hibernate
            throw new ExceptionInInitializerError(ex);
        }
    }

    // Retorna a SessionFactory
    public static SessionFactory getSessionFactory() {
        return sessionFactory;
    }
}
